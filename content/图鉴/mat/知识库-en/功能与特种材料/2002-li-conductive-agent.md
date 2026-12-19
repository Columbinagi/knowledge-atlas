## 2002. Conductive Additive

- id: `li-conductive-agent`
- 主题: `t7`

### 是什么
The lithium conductive agent is the carbon material that builds electron paths between active material particles. Lithium iron phosphate, ternary materials and graphite all have low electronic conductivity; without a low-resistance path from particle to particle the electrons cannot get through on charge and discharge, internal resistance rises, and rate and low-temperature performance fall together. The conductive agent stores no lithium and is only a supporting player, dosed at one to three percentage points, yet it decides directly whether electrons enter and leave every active particle. Three generations of morphology dominate: zero-dimensional conductive carbon black, one-dimensional carbon nanotube and two-dimensional graphene, chosen by dosage efficiency and process conditions; deliveries are mostly carbon black powder or CNT conductive slurry. Together with the binder it forms the small non-storing fraction of the electrode sheet, and the recipe always trades between conduction, bonding and active material share.

### 别名
Conductive carbon black, CNT conductive slurry, conductive agent

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Conductive agent: percolation network and three carbon morphologies"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Conductive agent: the electron path</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Percolation network between particles</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Black by dose · CNT bridges · graphene sheets</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Behind fast charging and high compaction</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">1%–3% dose, resistance set by the network</text></svg>
```

### 一句话
Conductive carbon black, carbon nanotube and graphene slurry build the percolation network of the electrode sheet.

### 演示注解
Figure note: a percolation network raised between active material particles.

### 正文分点

#### Why it is needed
Among cathode materials, lithium iron phosphate has extremely low electronic conductivity, and ternary materials are better but still far below metals; graphite anodes conduct anisotropically and particle-to-particle contact is loose. Without a conductive agent the electrode sheet is left with point contact between particles only, contact resistance is large, electrons take a long way round on charge and discharge, internal resistance is high, polarization is large and fast charging will not come up. The job of the conductive agent is to tie those scattered contact points into a net: electrons start from the collector, travel through the conductive network and enter every active particle. The dose is small, yet it sets the order of magnitude of the electrode's internal resistance.

#### Percolation network and aspect ratio
Added in small amount the conductive agent sits as isolated dots; past a certain fraction the particles touch each other and a path through the whole sheet suddenly forms — that fraction is the percolation threshold, and near it resistivity falls by several orders of magnitude. How high the threshold is depends on the aspect ratio of the filler: zero-dimensional carbon black is like small balls and needs numbers to pile up contact probability, so the threshold is high; one-dimensional carbon nanotube is like a long line and can bridge across the particle gaps with a small dose, so the threshold is low; two-dimensional graphene spreads by face contact, which is another efficiency again. The underlying logic of three generations living together is exactly this: morphology decides dosage efficiency.

#### Dispersion is the threshold
The aspect ratio of a carbon nanotube is both the merit and the trouble: van der Waals forces between tubes are strong, they tangle into bundles very easily, and dry mixing alone hardly separates them. A bundle left in the slurry not only fails to conduct but becomes a source of coating scratches and local resistance. Industry practice is to make CNT first into a high-viscosity slurry with dispersant, open the bundles by high-speed shear, ultrasound or milling, and then dose it into the electrode slurry. Whether dispersion is good shows in the fineness and stability of the slurry and in settling after standing, which is also why conductive slurry has become a product form of its own — what is bought is dispersion capability, not just carbon.

#### The tug of war between dosage and energy density
The conductive agent stores no energy, so one percentage point more means one percentage point less active material and a direct loss of energy density; but fast charging wants large current and small polarization, and high compaction squeezes the particles tighter and worsens contact, and both ask for a denser conductive network. The answer is to trade efficiency through high aspect ratio: at the same network density, CNT or graphene can be dosed a step below carbon black and the share saved is returned to the active material. This is the route of dosing less but more effectively, at the price of a costlier dispersion process and a slurry that is harder to keep stable. The recipe is not a contest of who doses least, but of who occupies the smaller share at equal internal resistance.

#### Metal impurities and purification
The conductive agent is a small fraction of the electrode sheet, but the metal impurities it brings in are magnified: particles of iron, copper, nickel and chromium left in the field dissolve and deposit, may pierce the separator or trigger a micro-short, and the industry controls them at the ppm level. There are two sources: residue from carbon black raw material and equipment wear, and the iron, cobalt and nickel catalyst residue of CNT production. Purification combines acid washing, high-temperature treatment and magnetic separation to press soluble and magnetic impurities below the limits; shipment is inspected on ash content, metal content and magnetic rod adsorption tests. The difference between battery-grade and general industrial carbon black lies to a large extent in this purification step.

### 使用场景
**什么时候用**

- The conductive network of lithium iron phosphate and ternary cathode slurry
- Fast-charging cells (a denser electron path is needed)
- CNT conductive slurry (the high-aspect-ratio, low-dosage scheme)
- Electrode sheets of silicon-based anodes —— silicon particles conduct poorly and expand a lot, so the electron path must be steadier
- Thick-coated, high-areal-capacity electrode sheets —— the electron path grows longer and the network must be denser

**什么时候不用**

- As a substitute for anode graphite or cathode active material (the conductive agent stores no energy and is only an auxiliary component)
- Rubber reinforcement (that is the post of carbon black 960, and the selection logic is completely different)
- Trying to solve a rate problem by adding more conductive agent alone —— rate is also limited by lithium-ion transport, electrode porosity and electrolyte wetting, and too much crowds out the active material

### 容易混淆
- vs **li-binder**：The binder handles bonding and the conductive agent handles conduction —— different duties, but their doses compete; an unbalanced ratio ends either in powder shedding or in raised internal resistance, and electrode design has to hold both ends at once.
- vs **carbon-black**：Rubber carbon black (960) exists to reinforce the mechanical properties of rubber, while lithium conductive carbon black exists to build an electron path —— the same family of material with selection logic (particle size, structure and surface requirements) pointing in opposite directions in the two industries.
- vs **graphite anode**：Graphite is the active material that stores lithium and contributes capacity itself; the conductive agent stores nothing and only builds the electron path —— both are carbon, but in the electrode sheet one is the warehouse and the other is the wire.

### 选择题
Why can a carbon nanotube conductive agent be dosed an order of magnitude below ordinary conductive carbon black?
- A. CNT has a high aspect ratio, and the linear structure easily builds a continuous conductive network between particles, so the percolation threshold is low
- B. Carbon nanotubes cost less than carbon black
- C. Carbon nanotubes have almost the same conductivity as carbon black, and the dosage difference comes from density
- D. Carbon nanotubes disperse naturally well in slurry and need no dispersant

答案: A

解析: Forming a percolation network depends on contact probability between particles —— a one-dimensional CNT can reach an aspect ratio of several hundred, so a small dose bridges the active material particles into a network; ball-shaped carbon black needs a large number of contact points to form a net, so the dosage efficiency of CNT is an order of magnitude higher.

### 接下来学什么

- [[li-binder]] —— the other supporting player in the same room —— the binder
- [[carbon-black]] —— rubber carbon black comparison —— the divide between reinforcement and conduction

### 来源
- Industry consensus (as of 2026-11)
