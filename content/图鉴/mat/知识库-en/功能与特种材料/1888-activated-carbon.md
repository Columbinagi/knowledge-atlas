## 1888. Activated Carbon

- id: `activated-carbon`
- 主题: `t7`

### 是什么

Activated carbon is a porous amorphous carbon made from carbon-bearing raw material by carbonization and activation; its core indicators are specific surface (500–3000 m²/g) and pore structure. Carbonization drives off the non-carbon components of the raw material and leaves a carbon skeleton; activation then etches that skeleton with high-temperature steam, CO₂ or KOH, digging a mass of micropores, mesopores and macropores inside — one gram of activated carbon has the adsorption area of a basketball court, and that is exactly this pore budget. It is not a material of one fixed specification: products that all answer to the name differ widely in iodine value, pore-size distribution, ash and particle size, so selection is really "pick the pores by the size of the molecule you want to adsorb". Common forms are granular carbon, powdered carbon, honeycomb carbon and activated carbon fiber; water purification and gas adsorption are its two general-purpose duties.

### 别名

Activated charcoal, AC, porous carbon

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Activated carbon: porous carbon with a huge specific surface, adsorbing in water treatment"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Activated carbon: a court per gram</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">C + activation · 500–3000 m²/g</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Graded adsorption by pore size</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">General adsorbent for water and gas</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Industry-standard practice (as of 2026-10)</text></svg>
```

### 一句话

One gram of activated carbon has the adsorption area of a basketball court: the general-purpose adsorbent for water and gas purification.

### 演示注解

Figure note: carbonization + activation · specific surface 500–3000 m²/g.

### 正文分点

#### The specific surface that activation digs out
Carbonize without oxygen at 600°C, then activate by steam or KOH etching at 800–1000°C — micropores grow explosively. Physical activation reacts steam or CO₂ with carbon: the pores stay mostly microporous, ash is low, the process is mature. Chemical activation uses agents such as KOH: it reaches higher specific surface and more micropores, but post-treatment must wash out the alkali and it corrodes equipment badly. Specific surface is the advertising word; what really decides adsorption is the pore volume that is usable for the target molecule — pores too small let the molecule in not at all, pores too large hold it weakly. Oxygen functional groups on the pore walls also shift hydrophilicity and the adsorption of polar molecules, so carbons of the same specific surface can behave very differently against different pollutants.

#### Graded adsorption by micropores, mesopores and macropores
Micropores (below 2 nm) adsorb small molecules, mesopores (2–50 nm) adsorb large molecules and proteins — the pore sizes have a clear division of work. Small molecules such as residual chlorine, odor molecules and VOC mainly enter the micropores and are held by dispersion forces on the pore walls; dyes, humic acid and proteins cannot enter micropores and need mesopores; macropores serve mainly as channels that let molecules reach the interior quickly. Real adsorption also involves competition: water vapor and natural organic matter take sites first, so the practical capacity sits below the pure-component test value; adsorption releases heat, so capacity falls as temperature rises. That is why water purification picks coconut-shell carbon with well-developed micropores, while decolorization and large molecules take coal-based or wood-based carbon. Once saturated it must be regenerated or replaced: adsorption only moves the pollutant, it does not destroy it.

#### Selecting coconut-shell, coal-based and wood-based carbon
Coconut-shell carbon is mostly micropores and goes to water purification, coal-based carbon is mostly mesopores and goes to decolorization, wood-based carbon is mostly macropores and goes to large molecules — pick the material by its pores. One layer finer: coconut-shell carbon is hard, wear-resistant and low in ash, common in drinking water and solvent recovery; coal-based carbon is cheap with medium strength, common in wastewater and flue-gas cleaning; wood-based carbon has coarse pores and low strength, fit for large molecules and emergencies. There are also nut-shell carbon, petroleum-coke-based carbon and activated carbon fiber; the last has short pore channels and fast adsorption-desorption, suiting gas-phase and fast cycles. Selection looks at iodine value (total micropores), methylene blue value (mesopores), carbon tetrachloride adsorption (gas phase), ash, particle size and pressure drop, and strength (no dusting under repeated regeneration). The same source with a different activation process varies a lot, so the COA governs.

#### Regeneration and service limits
Activated carbon transfers adsorption; it does not destroy: after saturation the pollutant is still inside the carbon, and poor disposal releases it again. Industrial regeneration takes three main routes: steam or thermal regeneration is the most common, but each pass loses some pore structure and mass; chemical regeneration washes the adsorbate out with a solvent, suiting high-value adsorbates; biological regeneration is slow and mostly for low-concentration long runs. Household water-filter cartridges are generally not regenerated but replaced on a cycle. Design points: leave enough margin for the replacement or regeneration cycle, set the replacement criterion on pressure drop and effluent indicators, and put pretreatment (turbidity reduction, iron and manganese removal) ahead of the bed to extend life. Its broad-spectrum adsorption is both strength and weakness — it adsorbs polar small molecules such as ammonia and formaldehyde weakly, so modification or a switch to zeolite or resin is needed.

### 使用场景

**什么时候用**

- Water purifiers (residual chlorine/odor/VOC adsorption)
- Air purification (formaldehyde/odor)
- Gold extraction and solvent recovery
- Advanced treatment of drinking water and industrial wastewater — final polishing of residual chlorine, color, COD and trace organics
- Solvent recovery and oil-vapor recovery — temperature- or pressure-swing adsorption cycles that recover organics

**什么时候不用**

- Regeneration or replacement after saturation — "adsorption saturation" is the service limit
- Weak adsorption of polar small molecules (ammonia/formaldehyde)
- High-concentration, high-humidity waste gas — the bed breaks through fast; condense, absorb or catalytically oxidize first
- Where the pollutant must be destroyed outright — incineration, RTO and the like are more thorough; activated carbon only moves it

### 容易混淆

- vs **molecular-sieve**：molecular sieves "crystalline channels that sieve precisely", activated carbon "amorphous pores that adsorb broadly" — the precise-sieve and broad-spectrum sides of adsorption.
- vs **ion-exchange-resin**：ion-exchange resins "exchange ions (high selectivity)", activated carbon "adsorb molecules (broad spectrum)" — the two routes of water treatment.
- vs **activated coke**：activated coke is also porous carbon, but its specific surface is low (hundreds of m²/g), its strength is high and its price low; it mostly serves flue-gas desulfurization and denitrification and can be regenerated repeatedly. Activated carbon has high specific surface and strong adsorption, fit for fine adsorption and water purification — coke for rough work, carbon for fine work.

### 选择题

Why is activated carbon "a basketball court per gram"?
- A. Activated carbon has extremely low density, so spreading it out covers a large area
- B. Carbonization + activation dig micropores and mesopores inside the carbon body — specific surface 500–3000 m²/g
- C. Carbon nano-hairs grow on the surface of every particle
- D. The figure refers to the total gas adsorbed

答案: B

解析: Carbonization + activation (steam/KOH/CO₂) digs micropores (<2 nm) and mesopores (2–50 nm) in the carbon body — specific surface 500–3000 m²/g; unpacked, the surface of 1 g of activated carbon measures 1500–3000 m² (half a basketball court to 7 courts).

### 接下来学什么

- [[molecular-sieve]] — molecular sieve comparison
- [[ion-exchange-resin]] — ion exchange comparison

### 来源

- Industry-standard practice (as of 2026-10)
