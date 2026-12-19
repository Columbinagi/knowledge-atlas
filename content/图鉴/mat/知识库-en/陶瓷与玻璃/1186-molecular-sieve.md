## 1186. Molecular Sieve (zeolite)

- id: `molecular-sieve`
- 主题: `t4`
- 分类: `c18`

### 是什么
A molecular sieve is a crystalline aluminosilicate (zeolite) with regular micropores — pore sizes precise to 3–10 Å, screening molecules by pore size, the workhorse of drying and adsorptive separation. Its pores are not created afterwards but are the cavities and channels of the crystal framework itself: silicon-oxygen and aluminum-oxygen tetrahedra share vertices into a three-dimensional framework, sodium, calcium and other cations plus water of crystallization occupy positions in it, and once they are driven out the channels are exposed. Pore size is set by the framework topology and the cation species, and swapping one cation for another (sodium for calcium, or for potassium) shifts the effective pore size by half a step — that is where the 3A/4A/5A grades come from. It is both adsorbent and catalyst: the polar surface dries deeply, and acid sites on the framework catalyze cracking and isomerization. Industry supplies it mostly as powder, then shapes it into spherical or extruded pellets for column packing.

### 别名
Zeolite molecular sieve, 3A/4A/5A/13X molecular sieve, synthetic zeolite

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Molecular sieve diagram: the crystal lattice itself encloses precise channels; small molecules and water enter, large molecules are blocked, molecules are screened by pore size, and polar adsorption is reversible and regenerable, serving both deep drying and shape-selective catalysis"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Molecular sieve: the lattice is the pore</text><rect x="150" y="44" width="100" height="120" rx="8" fill="var(--surface)" stroke="var(--border)"/><circle cx="200" cy="76" r="15" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="1.5"/><circle cx="200" cy="130" r="15" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="1.5"/><text x="200" y="44" text-anchor="middle" font-size="12" fill="none"> </text><circle cx="86" cy="100" r="20" fill="var(--bg-soft)" stroke="var(--orange)" stroke-width="1.5"/><text x="86" y="136" text-anchor="middle" font-size="12" fill="var(--orange)">Too big: blocked</text><line x1="108" y1="100" x2="144" y2="100" stroke="var(--orange)" stroke-width="1.5"/><circle cx="60" cy="76" r="7" fill="var(--brand)"/><text x="42" y="60" text-anchor="middle" font-size="12" fill="var(--brand)">Water/small</text><path d="M68 76 q30 -10 96 -4 l30 4" stroke="var(--brand)" fill="none" stroke-width="1.5"/><text x="200" y="180" text-anchor="middle" font-size="12" fill="var(--text-2)">3A/4A/5A/13X: one grade finer than activated carbon</text><text x="200" y="194" text-anchor="middle" font-size="12" fill="var(--text-3)">Regenerable many times; acid sites + pores = shape selectivity</text><rect x="14" y="196" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="210" text-anchor="middle" font-size="12" fill="var(--on-brand)">Deep drying to −70°C dew point — screened by size and polarity</text></svg>
```

### 一句话
The pores come from the crystal framework itself and are uniform down to the angstrom (3A/4A/5A/13X) — molecules are "put through security" by size and polarity; polar adsorption is reversible for tens of thousands of cycles, dew point can reach −70°C, and refinery catalysis is its second life.

### 演示注解
Figure note: the gray box is the crystal framework and the two circles are precise channels — small molecules pass through while large ones stop outside the box; the bottom line is the divide from activated carbon, "fine screening versus broad adsorption".

### 正文分点
#### The precision of "the lattice is the pore"
The pores of a molecular sieve come from the crystal framework (coordinated by sodium and calcium cations) — the pore size is uniform (3A 0.3 nm, 4A 0.4 nm, 5A 0.5 nm, 13X of the order of 1 nm), one grade finer than the amorphous pores of activated carbon; screening by molecular size and polarity makes the name "molecular sieve" literal. The precision comes from being crystalline: every crystal of a given grade has the same pore size, whereas activated carbon's pores are randomly etched during activation and spread from micropores to mesopores. That divides the work — to block everything above a given size, use a molecular sieve; to adsorb first and decolorize or deodorize, use activated carbon. Precision has its price too: a fixed pore size is not general-purpose, and the wrong grade adsorbs almost nothing.

#### The reversible cycle of "taking water but not keeping it"
Polar adsorption works through surface hydration and coordination — heating or reducing pressure restores it, over tens of thousands of cycles; the dew point can go below −70°C (cryogenic drying), a level ordinary desiccants cannot reach. The mechanism is that cations in the framework carry positive charge and the surface is highly polarized, while water is a strongly polar molecule, so it is held firmly; the adsorption is mostly physical, so raising temperature or lowering pressure drives the water off and the material itself is not consumed. Plants therefore run twin towers in turn: one adsorbs while the other is regenerated by purging with hot dry gas. Its weak point is clogging — dust, oil mist and large molecules enter the channels first and seal the pore mouths, leaving the capacity intact but the passage gone.

#### Catalysis is its second life
Framework acid sites (Bronsted and Lewis) plus regular channels equal shape-selective catalysis — FCC in refining, MTO (methanol to olefins) and hydroisomerization are all molecular sieve catalysis; "pore-size selectivity" lets reactants and products be chosen as if through security. There are three routes to selectivity: the reactant cannot get in, the product cannot get out, or the transition state will not fit — change the pore size and the product distribution changes. This is also why it was promoted from desiccant to refining core: adsorption is a physical process, catalysis a chemical one, and the same framework earns twice. The price is that catalysis demands more of acidity and hydrothermal stability, so the grade must be chosen to the reaction system.

#### Grades and selection
Selection looks at three things: how large the molecule to be blocked is, what else is in the system, and whether the regeneration conditions are adequate. 3A blocks water and admits almost nothing else, suiting deep drying; 4A is one step larger, removes water and also adsorbs small molecules such as carbon dioxide, and has served as a detergent builder; 5A is one step larger again, adsorbs normal paraffins, and is used to separate normal from branched isomers; 13X has the largest pores and high capacity and is often used for deep dehydration and decarbonization ahead of air separation. For a given duty, the pore size chosen to hug the molecular size is the most effective — too large blocks nothing, too small admits nothing. The grade is only the starting point; packing, regeneration sequencing and pre-filtration decide whether a plant runs for years.

### 使用场景
**什么时候用**

- Deep drying: compressed air, LNG, pressure-swing oxygen and nitrogen generation
- Shape-selective catalysis: refinery cracking, methanol to olefins; detergent builder (4A replaces phosphorus)
- Deep dehydration of natural gas, hydrogen and inert gases (where the dew point requirement is low)
- Solvent recovery and volatile organic compound concentration (choose hydrophobic zeolite for high-humidity duty)

**什么时候不用**

- Decolorizing and deodorizing large-molecule organics — activated carbon's larger pores suit better
- Coarse filtration under heavy dust — filter first, or the molecular sieve clogs
- Drying that only needs a medium or low dew point on a tight budget — silica gel is cheaper and costs less to regenerate

### 容易混淆
- vs **edlc-carbon**：two routes to porous adsorption — activated carbon has disordered pores (wide adsorption range, strong decolorizing and deodorizing), a molecular sieve has precise pores (selective drying and separation); the divide of "broad adsorption" versus "fine screening".
- vs **ysz**：both are in the zirconia/silicate family but entirely different — YSZ is a dense oxygen-ion conductor (carries oxygen, adsorbs no molecules), a molecular sieve is a porous adsorbent (adsorbs molecules, carries no oxygen); the "pore" serves as a channel in one and a screen in the other.
- vs **silica gel**：two generations of desiccant — silica gel is cheap and regenerates at low temperature, enough for a medium or low dew point; a molecular sieve keeps strong adsorption even at low water-vapor partial pressure, which is how cryogenic-level drying is reached, at the price of higher cost and regeneration energy. "Dry enough" versus "very dry".

### 选择题
A cryogenic air separation plant uses a molecular sieve rather than activated carbon for drying; the decisive difference is?
- A. A molecular sieve is cheaper
- B. A molecular sieve does not adsorb water
- C. Activated carbon is toxic
- D. The dew point required before cryogenic separation is below −70°C — the polar lattice adsorption of a molecular sieve stays strong at low water-vapor partial pressure (deep drying capability), while activated carbon has almost no adsorption force there

答案: D

解析: Desiccants split into two battlegrounds: for a medium or low dew point silica gel and activated carbon suffice, while deep drying (below −60°C) can only be held by the polar coordination adsorption of a molecular sieve at extremely low water-vapor partial pressure — the shape of the adsorption isotherm in the high- and low-humidity regions is the basis for the choice.

### 接下来学什么
- [[edlc-carbon]] —— the comparison point of porous carbon materials
- [[cordierite]] —— the boundary with another catalyst support

### 来源
- Zeolite molecular sieve structure and industrial application are common industry practice (as of 2026-10)
