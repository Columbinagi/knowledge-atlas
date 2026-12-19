## 1968. Polyimide Film

- id: `pi-film`
- 主题: `t7`

### 是什么

Polyimide film is the top-tier heat-resistant engineering film — the golden film among plastics. The PI backbone alternates aromatic rings with five-membered imide rings, and the ring structure locks the chain segments hard and dense, so the glass transition temperature and the thermal decomposition temperature are far above those of ordinary plastics: performance stays stable from cryogenic cold to high heat, the continuous service temperature reaches the 260°C grade, and it also takes soldering and high-temperature process steps for a short time. It is not melt-extruded but chemically formed into film: dianhydride and diamine polycondense in a polar solvent into a polyamic acid solution, which is cast onto a steel belt or a drum and then dehydrated and cyclized (imidized) into film by a stepped temperature ramp. The product is a golden, semi-transparent roll, commonly a dozen to a hundred-plus micrometers thick, graded by thickness, width, surface treatment and filler. It is also the usual base material for flexible circuits, motor slot insulation and aerospace thermal control.

### 别名

PI film, polyimide film, high-temperature film

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Polyimide film: heat-resistant base film for flexible circuits"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">PI film: the golden film of plastics</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Imide rings, 260°C continuous</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Rigid chain, still flexible</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">FPC flexible circuit substrate</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Industry consensus (as of 2026-10)</text></svg>
```

### 一句话

Stable performance from cold to hot over a wide range — the king of flexible-circuit base films.

### 演示注解

Figure note: imide rings, 260°C continuous.

### 正文分点

#### The heat-resistant skeleton of the imide ring

Temperature resistance comes from the chemical structure. The imide ring is a five-membered ring with an aromatic ring on each side, and the rings are joined by rigid bonds — this conjugated skeleton of aromatic plus heterocyclic rings hardly rotates internally, the chain is rigid and packs densely, thermal motion is suppressed, so the glass transition temperature is high and the coefficient of thermal expansion low. The imide bond itself is also stable: high bond energy, resistant to thermal oxidation and to most solvents and oils, and hard to scission under irradiation. The weakness comes from being too rigid: it neither melts nor dissolves, so it cannot be injection molded or melt-extruded and only goes by the precursor-solution route, with high processing temperatures and the cost of solvent recovery and imidization ovens. The temperature class depends on the grade and thickness; 260°C continuous is the common figure, short-time peaks are higher, and the maker's data sheet governs.

#### Cast and imidized film forming

PI film is not melt-blown. The first step is varnish: monomers such as pyromellitic dianhydride (PMDA) and diaminodiphenyl ether (ODA) polycondense at low temperature in polar solvents such as NMP and DMAC to give a viscous polyamic acid solution — a soluble, flowable precursor, not the final PI. The second step is casting: the solution is coated through a die onto a mirror steel belt or a drum, with thickness and evenness controlled, and enters a bake tunnel. The third step is imidization: the temperature ramps up, the solvent evaporates first, then high heat dehydrates and closes the ring, turning the polyamic acid into insoluble, infusible PI; too fast a ramp causes bubbles and cracks, so the ramp curve is the core of each maker's process. Finally the film is wound, slit and inspected for pinholes. Thickness and flatness come from casting and tension control, which is also why PI film is expensive to make.

#### The electronic backbone of FPC

The largest use of PI film is flexible circuitry. It serves as the base material and is laminated with copper foil through an adhesive into a three-layer flexible copper clad laminate (FCCL), which is then etched into circuits and covered with a coverlay — that is the bendable board inside phones, camera modules and battery cables. The reasons for choosing it are direct: reflow soldering runs through ovens at over two hundred degrees Celsius and PET deforms as soon as it is baked while PI does not; flex life is long, and dynamic applications that bend one hundred thousand times are its signature; insulation is good, and a thin layer separates the circuits. PI film absorbs water rather readily, so boards must be baked dry before lamination or bubbles appear at high temperature; rolled copper foil resists bending better than electrodeposited copper; the hotter the reflow, the more PI is worth. Flexible heaters and solar-wing base films on spacecraft also use PI, on the same thin, flexible and heat-resistant combination.

#### Modifications and the specification family

Beyond temperature resistance, PI film has a string of strengths: mechanical strength and dimensional stability are near the top among engineering films, it resists radiation and chemicals, and it outgasses little in vacuum, which is why aerospace thermal control and flexible solar wings use it too. The weaknesses are just as clear: first, it is expensive, with high-purity monomers, polar solvents, film forming and imidization all costing energy; second, it absorbs water rather readily (typically on the order of one to three percent) and its dimensions move with humidity, so it must be baked before lamination and etching; third, strong alkali and high-temperature steam hydrolyze the imide bond, so alkaline environments are its weak spot. The specification family splits by use: the standard golden film, black light-blocking film, transparent film, thermally conductive film filled with boron nitride or aluminum oxide, and variants that can be melt-processed. Selection fixes temperature class and thickness first, then color, surface treatment and filler.

### 使用场景

**什么时候用**

- Base film for flexible circuits (FPC)
- Motor slot insulation and heat-resistant wrapping
- Aerospace insulation and flexible heating films
- Structural film for pressure sensors, strain gauges and flexible heaters
- Base film for spacecraft multilayer insulation blankets and flexible solar wings

**什么时候不用**

- Ordinary insulation —— PET and the like are more economical
- Long contact with strong alkali or high-temperature steam —— the imide bond hydrolyzes
- Optical windows that must be clear and colorless —— PI film itself is amber and transmits light with a yellow cast

### 容易混淆

- vs **fccl**：FCCL is the finished flexible board of PI film plus copper foil, PI film is the raw material —— film and board, upstream and downstream.
- vs **bopet**：BOPET has limited temperature resistance, PI film runs at 260°C continuously —— one temperature class apart.
- vs **ptfe**：The temperature classes are close (both at the 260°C grade) but the characters are completely different —— PI is rigid, thin and strong, and can serve as FPC base film and structural film; PTFE is soft, slippery, low in dielectric constant and extreme in chemical resistance, but weak in strength and hard to bond, and suits high-frequency insulation and sealing —— a structural film versus a dielectric film.

### 选择题

Why is PI film both heat resistant and flexible?
- A. Glass fiber is added to PI film so that it resists heat
- B. PI film is thin so it is not afraid of heat
- C. The rigid skeleton of imide five-membered rings plus aromatic rings resists heat, while the thin-film form keeps it flexible
- D. Flexibility and heat resistance contradict each other and cannot be had together

答案: C

解析: The imide five-membered ring plus aromatic ring skeleton is extremely rigid (260°C continuous service), yet the macromolecular chains are oriented in thin-film form —— rigid segments and flexible form coexist; the imide bond is chemically stable against solvents and irradiation.

### 接下来学什么

- [[fccl]] —— flexible copper clad laminate comparison
- [[bopet]] —— BOPET comparison

### 来源

- Industry consensus (as of 2026-10)
