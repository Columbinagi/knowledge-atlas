## 1702. Amorphous Alloy / Metallic Glass

- id: `amorphous-alloy`
- 主题: `t7`

### 是什么
Metallic glass (amorphous alloy) is a metal that bypasses crystallization by rapid solidification, freezing the disordered atomic structure of the liquid into the solid — with no grain boundaries and no dislocations, its strength approaches the theoretical limit and it is also a soft magnetic material of very low loss. It is a metastable material: thermodynamically it does not sit at the lowest energy state, it is only kinetically frozen, so once given enough energy (heating) it crystallizes and reverts to an ordinary metal. In composition it is not a single element but a multi-component alloy (iron-based, zirconium-based, copper-based and others), and atomic size mismatch plus negative enthalpy of mixing slow crystallization so the cooling-rate threshold drops from ribbon grade to bulk grade. In engineering it is chosen as a special material of high strength, high elasticity and low magnetic loss, not as a general substitute for ordinary structural steel.

### 别名
Amorphous alloy, metallic glass, bulk metallic glass (BMG)

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Metallic glass: crystalline metal queues its atoms and deforms by dislocation glide, rapid cooling leaves no time to queue and freezes the liquid's disorder — no grain boundaries, high strength and elasticity, low loss without pinning, at the price of room-temperature brittleness and high-temperature crystallization"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Metallic glass: rapid cooling freezes disorder</text><rect x="14" y="40" width="162" height="80" rx="8" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><text x="95" y="55" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Crystalline metal</text><circle cx="55" cy="72" r="3.5" fill="var(--border)"/><circle cx="73" cy="72" r="3.5" fill="var(--border)"/><circle cx="91" cy="72" r="3.5" fill="var(--border)"/><circle cx="55" cy="86" r="3.5" fill="var(--border)"/><circle cx="73" cy="86" r="3.5" fill="var(--border)"/><circle cx="91" cy="86" r="3.5" fill="var(--border)"/><circle cx="55" cy="100" r="3.5" fill="var(--border)"/><circle cx="73" cy="100" r="3.5" fill="var(--border)"/><circle cx="91" cy="100" r="3.5" fill="var(--border)"/><text x="95" y="114" text-anchor="middle" font-size="12" fill="var(--text-3)">Atoms queue · dislocations glide</text><line x1="184" y1="80" x2="216" y2="80" stroke="var(--border)" stroke-width="1.5"/><rect x="224" y="40" width="162" height="80" rx="8" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="1.5"/><text x="305" y="55" text-anchor="middle" font-size="13" font-weight="700" fill="var(--brand)">Metallic glass</text><circle cx="255" cy="68" r="3.5" fill="var(--brand)"/><circle cx="290" cy="64" r="3.5" fill="var(--brand)"/><circle cx="325" cy="72" r="3.5" fill="var(--brand)"/><circle cx="350" cy="84" r="3.5" fill="var(--brand)"/><circle cx="262" cy="90" r="3.5" fill="var(--brand)"/><circle cx="300" cy="88" r="3.5" fill="var(--brand)"/><circle cx="335" cy="98" r="3.5" fill="var(--brand)"/><text x="305" y="114" text-anchor="middle" font-size="12" fill="var(--text-3)">Disordered · no grain boundary</text><text x="200" y="146" text-anchor="middle" font-size="12" fill="var(--text-2)">Elastic limit 2% · core loss 60–80% lower</text><text x="200" y="164" text-anchor="middle" font-size="12" fill="var(--text-3)">Cost: brittle when pulled; crystallizes above 450°C</text><rect x="14" y="196" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="210" text-anchor="middle" font-size="12" fill="var(--on-brand)">Hinges that survive drops; grids that save power</text></svg>
```

### 一句话
A metal that, slowly cooled, "queues up" into a crystalline state and deforms by dislocation glide; rapid cooling leaves the atoms no time to queue and freezes the liquid's disorder directly — no grain boundaries, high strength, an elastic limit of about 2%, and magnetization without pinning, so distribution-transformer cores have 60–80% lower no-load loss than silicon steel.

### 演示注解
Figure note: the ordered dots in the left box are crystalline atoms queued up, the scattered brand-colored dots in the right box are frozen disorder, the rapid-cooling arrow between them is the switch at the boundary, and the two lines below give the dividend and the price.

### 正文分点
#### Why Disorder Is Strong
Crystalline metal deforms by dislocation glide, and grain boundaries are roadblocks; the amorphous state has no lattice — atomic clusters can only rearrange as a whole, the elastic limit can reach 2% (an order of magnitude above crystalline metal), and zirconium-based bulk metallic glass has a tensile strength of 1.7–2.0 GPa: phone hinges and watch cases use it as a metal that survives drops. The root of the strength is that there is no ready slip plane: with no mobile dislocations, local deformation must first set a whole atomic cluster rearranging (a shear band), which needs far higher stress, so yield strength is high and the elastic limit is large. The price sits in the same place: once a shear band forms it propagates fast, appearing macroscopically as brittle fracture with no necking warning — which is why it is strong yet poor in tension.

#### Why Disorder Saves Power
Magnetization is not pinned by a lattice — coercivity is very low and hysteresis loss small: iron-based amorphous ribbon in distribution-transformer cores gives 60–80% lower no-load loss than silicon steel, and every unit swapped in the grid saves power year after year; nanocrystalline ribbon (iron-based with a trace of Cu/Nb, annealed to precipitate nanocrystals) goes a step further. Mechanically, domain-wall motion in a crystalline material is pinned by grain boundaries, precipitates and dislocations, and under an alternating field the walls rub back and forth and generate heat (hysteresis loss); the amorphous state has none of these obstacles, the walls move smoothly, coercivity is small and loss is low. Another reason is that resistivity is higher than in the crystalline state, so eddy-current loss is also smaller — the thin-ribbon form itself (tens of micrometres) exists to press eddy currents down.

#### Why Bulk Pieces Are Hard
Metal crystallization is a race measured in milliseconds — the atoms must be given no time to queue up: multi-component composition, large atomic size mismatch and negative enthalpy of mixing are the three design principles that slow crystallization. Zirconium-based and iron-based systems are the mainstream; 3D printing and large bulk metallic glass remain the frontier. The difficulty has three layers: the cooling rate has to pass through the whole section, and the thicker the part the slower the core and the earlier it crystallizes, so bulk part size is capped by a critical diameter (from a few millimetres to tens of millimetres depending on the system, indicative); composition design has to satisfy both ease of making and usefulness, and the usable window is narrow; shaping relies on casting or thermoplastic forming, with little machining allowance. The price: brittle at room temperature — tensile plasticity is practically nil and it is notch-sensitive, so tensile-dominated structural parts dare not use it; annealing above the crystallization temperature (about the 450–550°C band) sends it back to an ordinary crystalline state.

#### Ribbon or Bulk
The same class of material has three delivery forms in industry, with quite different uses. Thin ribbon and strip: iron-based amorphous and nanocrystalline ribbon, tens of micrometres thick and tens to hundreds of millimetres wide, wound into coils, mainly for transformer and reactor cores and instrument transformers; it is made into ribbon in one rapid-quenching step and is the cheapest. Bulk metallic glass (BMG): castings from millimetres to centimetres, with high strength and elastic limit, used for hinges, watch cases and ball heads in consumer electronics — small, thick, load-bearing parts — shaped by casting and thermoplastic forming. Powder: gas-atomized amorphous powder for spray coatings, powder metallurgy and 3D printing, suited to wear- and corrosion-resistant surface layers. The selection logic across the three forms is that shape decides process: thin and long takes ribbon, thick and three-dimensional takes bulk, coating takes powder.

### 使用场景
**什么时候用**

- Distribution-transformer cores (iron-based amorphous ribbon) — the grid side where no-load loss matters
- Consumer-electronics hinges and watch cases (zirconium-based) — high strength and elastic limit, formable
- High-frequency inductors and instrument-transformer cores (nanocrystalline ribbon) — low loss at high frequency
- Wear- and corrosion-resistant coatings for pumps, valves and molds (amorphous powder) — surface strengthening

**什么时候不用**

- Tensile-dominated structure — brittle fracture without warning
- Long-term service above 450°C — crystallization failure
- Structural parts needing large thick sections — critical diameter limit

### 容易混淆
- vs **Silicon steel**：the territory of mains-frequency high-power transformers is still silicon steel's — amorphous has low saturation flux density (about 1.56 T versus 2.0 T) and its ribbon is thin and costly, so it wins only on distribution no-load loss.
- vs **Liquid metal (gallium-based)**：the names collide — amorphous alloy is solid disorder, gallium-based alloy is a true liquid; in commerce "liquid metal" mostly means the latter.
- vs **Silicate glass**：both are disordered, but amorphous alloy is metallic bonding, conducts electricity and heat, and can be cast; silicate glass is a covalent-bond insulator — metallic glass versus oxide glass.

### 选择题
Why is the no-load loss of an amorphous transformer core far below silicon steel? The root is:
- A. No grain boundaries and little magnetic anisotropy — domain reversal is almost unpinned, and both hysteresis and eddy-current loss channels narrow at once
- B. Resistivity is zero
- C. It is thicker
- D. It is non-magnetic

答案: A

解析: domain reversal in a disordered structure is almost unpinned — coercivity is very low; the ribbon is only on the 25 μm order, which presses eddy currents down further — both loss channels narrow at once.

### 接下来学什么
- [[niti-sma]] —— a fellow special metal for comparison
- [[superconductor]] —— another extreme answer to the electrical-loss question

### 来源
- Iron-based amorphous ribbon cutting no-load loss by 60–80% against silicon steel is the common distribution-industry figure (as of 2026-10)
- The three principles of amorphous formation are the consensus of the bulk metallic glass field (Inoue criteria)
