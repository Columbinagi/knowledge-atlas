## 1898. Activated Alumina

- id: `activated-alumina`
- 主题: `t7`

### 是什么

Activated alumina is a porous γ-Al₂O₃ obtained by dehydration at relatively low temperature, usually made into white beads, and is one of the most common industrial desiccants and catalyst supports. It shares one chemical formula with dense alumina ceramics used for structural parts, yet is a completely different form: the γ phase keeps a huge internal surface (specific surface 200–400 m²/g) and a mass of channels, and grabs molecules through surface hydroxyls and Lewis acid sites; once high-temperature calcination turns it into the α phase the pores collapse, specific surface falls very low, and adsorption ability disappears with it. The raw material is aluminum hydroxide or an aluminum salt, converted by rapid dehydration and shaping; low cost and large-volume supply are why it holds its ground in the industrial drying and carrier market. It belongs to oxide-based adsorbents, and its polar surface makes it prefer polar molecules such as water. Common forms are beads, extrudates and powder, graded by particle size, bulk density and crush strength.

### 别名

Activated alumina, desiccant, γ-Al₂O₃

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Activated alumina: porous γ-Al2O3 for drying, catalysis and fluoride removal"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Activated alumina: a double act in drying and catalysis</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">γ-Al₂O₃ beads · hydroxyl adsorption</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Dew point -40°C drying + catalyst support + fluoride</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Air drying and catalyst supports</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Industry-standard practice (as of 2026-10)</text></svg>
```

### 一句话

It absorbs water to dry air, supports catalysts and treats fluoride water — the multifunctional form of porous alumina.

### 演示注解

Figure note: γ-Al₂O₃ beads · hydroxyl adsorption.

### 正文分点

#### Adsorption on surface hydroxyls and Lewis acid sites
The adsorption force comes from surface chemistry. A γ-Al₂O₃ surface bristles with hydroxyls (-OH) plus coordinatively unsaturated aluminum sites (Lewis acid sites): a water molecule hangs on a hydroxyl by hydrogen bonding at one end and coordinates its lone pair to an aluminum site at the other, and the two effects add up, holding it tighter than ordinary physisorption. Hence its strong selectivity for polar molecules (water, alcohols, ammonia) and its indifference to non-polar organics — the root of the division of labor with activated carbon. Equilibrium water uptake can exceed 20% of its own weight, but adsorption gives off noticeable heat and the bed warms up. Specific surface is 200–400 m²/g, and pore volume and pore size vary by grade; the pore-size distribution decides which molecule size is "caught". Hydroxyl density and type can be tuned by calcination temperature and steam treatment, so two lots of the same specific surface may still have different isotherms.

#### Use in drying air
The most common post is drying compressed air and instrument air. Air out of a compressor carries water, and in winter pipes freeze and instruments get damp; a drying tower packed with activated alumina can hold outlet dew point at the -40°C grade, so pipes do not condense in summer or freeze in winter. Regeneration comes in two kinds: heatless (pressure-swing, purging at reduced pressure with a little dry air) and thermal (heating to 200–300°C to drive the water off). The bed is usually designed as two towers switching over, one adsorbing and one regenerating. Loading matters too: flow direction, bed height and velocity must be right — too fast and contact time is short, so the dew point cannot be pushed down. A lower dew point is not always better: the lower you push it, the more regeneration energy and adsorbent you spend, so the system is sized to the actual requirement at the point of use.

#### Three uses: drying / catalysis / fluoride removal
The second identity is catalyst support: impregnate nickel, cobalt or molybdenum into the channels, and the high specific surface of γ-Al₂O₃ disperses the active phase into nanoscale particles; hydrotreating, reforming and automotive exhaust cleanup all use it as the base. The third identity is fluoride removal: fluoride ions in drinking water undergo ligand exchange with surface hydroxyls of the alumina and are fixed onto the surface; treating low-concentration fluoride water is cheap and simple, and it is a routine means of drinking-water safety in many regions. Fluoride removal is strongly pH dependent, with higher capacity under mildly acidic conditions; after saturation the bed is regenerated with alkali, and aluminum leaching must be controlled or the treated water is polluted instead. As a support, pore structure and surface acidity matter too: too many acid sites trigger side reactions, and pores too small keep the active phase out.

#### Forms and grades
Grade differences in activated alumina lie half in the "phase" and half in the "form". The phase must be a transition state such as γ or η; over-high calcination turns it to α and kills adsorption. Forms split into bead, extrudate and powder — beads flow well and pack evenly, good for fixed beds; extrudates give lower pressure drop; powder serves fluidized beds or direct carrier slurries. Selection looks at four numbers: specific surface, pore volume and size, bulk density, crush strength. The first two set adsorption capacity, the last two set bed resistance and life: too low a bulk density and the bed shifts, insufficient strength and handling crushes it into fines that plug the bed. When buying desiccant, also check "static water uptake" and "capacity retention after regeneration". The rollability and attrition rate of beads set packing efficiency; an unevenly packed tower develops channeling and part of the bed breaks through early.

### 使用场景

**什么时候用**

- Air drying (dew point -40°C)
- Catalyst supports (hydrotreating/reforming)
- Fluoride removal from drinking water
- Drying towers for natural gas and instrument air (two towers switching for continuous duty)
- Water-removal guard ahead of PSA nitrogen and oxygen generation

**什么时候不用**

- Saturated adsorbent needs regeneration (thermal regeneration at 180–300°C)
- Weaker than activated carbon on organic vapors
- Deep drying below -70°C — molecular sieve fits better
- Adsorbing non-polar organic vapors — activated carbon is more efficient

### 容易混淆

- vs **activated-carbon**：activated carbon is "carbon-based, adsorbs organics", activated alumina is "oxide-based, adsorbs water/fluoride" — the division between carbon-based and oxide-based adsorbents.
- vs **al2o3**：Al₂O₃ ceramics are "dense wear-resistant structural materials", activated alumina is "porous adsorptive functional material" — the structural and functional grades of the same oxide.
- vs **molecular-sieve**：molecular sieves have smaller pores and sieve by molecular size, reach lower dew points in deep drying and take higher temperatures; activated alumina adsorbs through a polar surface, with an edge in strength and cost, and is often put ahead of the sieve as "coarse drying" to eat most of the water first. A multilayer bed with the two in series is the most common design for compressor dryers.

### 选择题

Why can activated alumina "dry air to a -40°C dew point"?
- A. The pores condense water into ice and store it
- B. Alumina reacts with water to form a crystalline hydrate
- C. Hydroxyls and Lewis acid sites on the γ-Al₂O₃ surface hold water firmly by hydrogen bonding + coordination — uptake can reach 20%+ of its own weight
- D. A low dew point means a low temperature, so the desiccant is refrigerating

答案: C

解析: Abundant hydroxyls (-OH) and Lewis acid sites on the γ-Al₂O₃ surface — water molecules are held firmly by hydrogen bonding + coordination; equilibrium water uptake can reach 20%+ of its own weight — "the drying power of surface chemistry".

### 接下来学什么

- [[activated-carbon]] — activated carbon comparison
- [[al2o3]] — the alumina family

### 来源

- Industry-standard practice (as of 2026-10)
