## 700. Thermally Conductive Plastics

- id: `thermal-plastic`
- 主题: `t2`
- 分类: `c8`

### 是什么
Thermally conductive plastics are insulating heat-conducting polymers filled with ceramic powders such as aluminum oxide or boron nitride — they conduct 1–5 W/(m·K) and are insulating by nature: the "safe plastic that also sheds heat" for LED driver housings and motor insulation parts.

The matrix is usually an engineering plastic such as polyamide, polyester, polyphenylene sulfide, polycarbonate or polyether ether ketone, and the filler is an insulating ceramic such as aluminum oxide, boron nitride, aluminum nitride or magnesium oxide; loading is typically 20%–60%, and touching particles pass heat from one end to the other. It answers a triple constraint: heat must be shed, the part must insulate, and it must still be injection moldable. A metal shell sheds heat fast, but live parts then need a separate insulating layer and fasteners — more interfaces, a longer process. By conduction direction, commercial grades include anisotropic ones that are "high in-plane, ordinary through thickness"; before choosing, ask which way the heat flows.

### 别名
Thermally conductive engineering plastics, insulating thermally conductive compounds, filled thermally conductive plastics

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Thermally conductive plastic: pure polymer conducts only 0.2, filling 20%-60% alumina or boron nitride powder bridges particles into heat chains at 1-5 W/mK; still insulating so it can be an appliance housing; it splits classes with metal heat spreaders between insulating-light and high-efficiency; low contact resistance is the hidden gain of one-piece molding"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Ceramic bridges: insulation plus heat path</text><rect x="30" y="40" width="200" height="72" rx="6" fill="var(--surface)" stroke="var(--border)"/><circle cx="70" cy="62" r="8" fill="var(--brand)"/><circle cx="105" cy="72" r="8" fill="var(--brand)"/><circle cx="140" cy="62" r="8" fill="var(--brand)"/><circle cx="175" cy="76" r="8" fill="var(--brand)"/><circle cx="90" cy="88" r="7" fill="var(--bg-soft)" stroke="var(--border)"/><circle cx="155" cy="90" r="7" fill="var(--bg-soft)" stroke="var(--border)"/><text x="130" y="106" text-anchor="middle" font-size="12" fill="var(--text-3)">Blue: alumina/BN heat chain</text><rect x="252" y="40" width="130" height="72" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="317" y="60" text-anchor="middle" font-size="12" fill="var(--text-2)">1–5 W/(m·K)</text><text x="317" y="78" text-anchor="middle" font-size="12" fill="var(--text-3)">Plain polymer only 0.2</text><text x="317" y="96" text-anchor="middle" font-size="12" fill="var(--text-3)">Still insulating · tunable</text><line x1="230" y1="76" x2="250" y2="76" stroke="var(--border)" stroke-width="1.5"/><rect x="14" y="130" width="372" height="24" rx="6" fill="var(--brand)"/><text x="200" y="146" text-anchor="middle" font-size="12" fill="var(--on-brand)">LED driver case · motor end cap · power module heat part</text><text x="200" y="172" text-anchor="middle" font-size="12" fill="var(--text-3)">One-piece hidden gain: no contact resistance, no pad</text><text x="200" y="192" text-anchor="middle" font-size="12" fill="var(--text-3)">Metal needs insulation; plastic is born insulating — a plus</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Too much filler goes brittle — heat versus impact trade-off</text></svg>
```

### 一句话
Ceramic powder "bridges" into heat-conducting chains inside the polymer: 1–5 W/(m·K) and insulating by birth — the "safe plastic that sheds heat" for LED housings and motor insulation parts.

### 演示注解
Figure note: the left box strings particles into a heat chain (the loading decides whether the chain closes), the right box gives the conductivity figures; the bottom lines cover the one-piece contact-resistance gain and the filler trade-off.

### 正文分点

#### The "particle bridging" conduction mechanism
Polymers themselves conduct only at the 0.2 W/(m·K) level — heat moves by molecular chain vibration, which is inefficient; fill aluminum oxide or boron nitride powder to 20%–60% and the particles touch one another, forming continuous paths — "percolation" conduction, where loading and particle size distribution are the heart of the formulation.

Ceramic fillers carry heat by phonons (lattice vibration), and the rate drops across every particle–resin interface, so fillers are often coupling-agent treated to lower interface resistance. On particle size, a bimodal distribution — large particles build the skeleton, small ones fill the gaps — raises packing density; boron nitride is a platelet filler, and its orientation can also form in-plane paths.

The skin-core structure and flow orientation of an injection molded part make conduction anisotropic — usually clearly higher along flow than through thickness, so a heat path must be calculated from the effective through-thickness value.

#### "Insulating" is its identity card
A metal heat spreader needs an insulating pad (mica or beryllium oxide) — every interface layer is resistance; thermally conductive plastic is born insulating and molded in one piece — the resistance chain is one link shorter, and with the insulating part gone, system-level cooling sometimes wins.

The safety-standard value is real: parts such as LED drivers and motor end caps require creepage distance and withstand voltage between live parts and touchable surfaces; a metal shell must satisfy that with an insulating liner or plastic overmolding, while a thermally conductive plastic brings it in a single shot. It can also mold cooling ribs, mounting bosses, snaps and air ducts in one piece, saving assembly and secondary operations. What must be said is that "insulating" does not mean "proof against every voltage": withstand voltage, insulation resistance, comparative tracking index and flame rating all have to be selected to the whole-machine safety standard, and contamination and moisture lower the real level.

#### The two ends of the balance
The more filler, the higher the conduction but the worse the toughness — a housing must not crack when dropped, so formulations balance between 1–3 W/(m·K); high-loading grades above 5 are mostly precision internal parts.

High loading brings three side problems: melt viscosity rises, and injection pressure and mold wear grow; shrinkage and anisotropy increase, so thin long parts tend to warp; impact strength and elongation at break fall, so snaps and screw bosses must be redesigned. A common compromise is a combined filler-plus-glass-fiber recipe — the glass fiber restores strength and the ceramic powder handles conduction, but both make flow worse, so gates and venting have to be re-planned. Do not choose a grade on one conductivity number alone: at the same 2 W/(m·K) class, different matrices can differ widely in heat resistance, flame rating, dielectric behavior and cost.

#### Anisotropy and the resistance chain
Grade data sheets mostly quote in-plane or best-direction values, while the real heat path often runs through thickness — the two directions can differ several-fold, so use the value for the direction in question and never calculate through-thickness resistance from an in-plane number.

The full chain is chip → interface material → housing → air: the plastic shell is only one link, and interface contact resistance is often larger; the value of one-piece molding is exactly one interface less. Wall thickness is a trade-off — a thicker wall lowers spreading resistance but raises conduction resistance, so an optimum exists. In structural parts, lay out screw bosses and ribs as heat bridges that carry heat along the ribs to large housing areas; metal inserts can lift local conduction but introduce new interfaces and insulation problems.

### 使用场景
**什么时候用**

- LED driver and luminaire housings (where insulation is required)
- Motor insulation end caps, insulating heat spreaders for power modules
- Low-voltage appliance, connector and sensor housings (insulation plus heat)
- Insulating thermally conductive structural parts for PV inverters and charging modules

**什么时候不用**

- High-power CPU/GPU cooling — metal heat pipes or vapor chambers
- High-precision dimension parts — filler makes shrinkage hard to control
- Places needing above 10 W/(m·K) or a high heat flux — metal heat pipes, vapor chambers or ceramic substrates
- Structural housings under strong impact or drop — high-loading grades lack toughness

### 容易混淆
- vs **tim**：TIM is an "interface material" (thermal grease or pads), while thermally conductive plastic is a "structural material" — one fills gaps, one is the shell; they sit in different places in the system.
- vs **a380**：A metal die-cast shell conducts 100+ but needs insulation treatment; thermally conductive plastic conducts 1–5 but is born insulating — a trade between "efficiency" and "safety integration".
- vs **Ceramic Substrates**：Aluminum oxide or aluminum nitride substrates conduct above 20 W/(m·K) and insulate and resist heat better, but they can only be flat plates, are brittle and hard to form into three-dimensional shapes; thermally conductive plastic conducts 1–5 but can be molded into any housing — a division between "high conduction in a plane" and "moldable in three dimensions".

### 选择题
Replacing die-cast aluminum with thermally conductive plastic for an LED bulb housing, what is the decisive engineering consideration?

- A. Safety certification requires an insulating housing — an aluminum shell needs an insulation layer or plastic overmolding, while a one-piece thermally conductive plastic saves that step, so overall resistance and cost actually win
- B. Plastic conducts heat better
- C. Plastic resists higher temperature
- D. Aluminum cannot be molded

答案: A

解析: The heat flux of a small luminaire is modest, and a plastic shell at 1–3 W/(m·K) is "good enough"; but the reductions that insulation certification allows (no pad, no overmolding) lower both system resistance and BOM — this is "good-enough conduction" beating "excess conduction".

### 接下来学什么
- [[tim]] —— interface thermal materials
- [[a380]] —— metal die-cast shell contrast
- [[bn]] —— boron nitride filler itself

### 来源
- Common industry convention (as of 2026-10)
