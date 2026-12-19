## 2000. Electrode Binder

- id: `li-binder`
- 主题: `t7`

### 是什么
The lithium electrode binder is the polymer material that bonds active material, conductive agent particles and the current collector into one continuous electrode sheet, usually under three percent of the sheet mass. It stores no lithium itself and conducts no electricity, yet it is the structural skeleton that lets the sheet stand: it suspends the particles during coating, glues them firm after drying, keeps powder from shedding during roll pressing and winding, and restrains the active material from falling away during cycling. No other component in the cell is so small in dose and so large in effect. By solvent route it divides into oil-based and water-based: cathodes mostly use PVDF with NMP, the anode mainstream is the water-based SBR plus CMC system, and silicon-based anodes turn to high-polarity binders of the PAA family. It is not a general-purpose glue but a battery-grade material customized for electrode coating, with molecular weight, viscosity and metal impurities all controlled to battery limits.

### 别名
Battery binder, electrode binder, PVDF binder

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Electrode binder: particle bonding skeleton, oil and water systems"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Electrode binder: the structural skeleton</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Active material and conductive agent bonded</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Cathode oil PVDF · anode water SBR+CMC</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Silicon anodes turn to PAA systems</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Under 3% of mass, but it holds the sheet</text></svg>
```

### 一句话
PVDF, SBR+CMC and PAA — the three great electrode bonding systems, the structural skeleton of the electrode sheet.

### 演示注解
Figure note: active material and conductive agent bonded into one body.

### 正文分点

#### The nature of bonding
The fluorine atoms on the PVDF backbone are strongly polar and can adsorb onto polar groups on the active particle surface; after coating and drying the polymer solidifies at the particle contact points and, together with mechanical interlocking, sews the graphite or cathode particles onto the current collector. Bonding strength rests on three things: the molecular weight and crystallinity of the binder itself, whether it is distributed evenly in the slurry, and whether a continuous network forms after drying. Too little bonding shows up directly as powder shedding in roll pressing, edge loss in slitting, and active material coming off the collector during cycling, with capacity and life falling together; too much bonding crowds out the active material share and raises internal resistance.

#### Two systems for cathode and anode
The cathode works at a high potential where PVDF resists oxidation, so the cathode goes oil-based: PVDF dissolved in NMP holds the ternary or lithium iron phosphate particles, at the price that NMP is toxic and has to be recovered. The anode works at low potential, where PVDF would be reduced and decomposed and does not apply; graphite also has a weakly polar surface that oil-based bonding does not hold well. So the anode turns water-based: SBR rubber particles form flexible bonding points after drying and buffer the expansion and contraction of graphite; CMC thickens and suspends, so the slurry does not settle and the coating does not sag. The two systems divide by potential environment and solvent route, not by which is more advanced.

#### Silicon anodes call for a new binder
A silicon-carbon anode changes volume by several times on charge and discharge, where graphite changes only a few percent. The bonding points of conventional PVDF or SBR are stretched again and again and finally tear, silicon particles come loose from the conductive network, and capacity fades quickly. PAA, polyacrylic acid, carries a large number of carboxyl groups on its backbone that form hydrogen bonds with hydroxyls on the silicon surface; bonding strength is high and can partly recover through repeated deformation, which the industry calls a self-healing ability; crosslinked systems then link the molecular chains into a network and resist expansion further. For silicon anodes to reach mass production, a generational change of the bonding system is one of the preconditions.

#### The delicate balance of dosage
Neither binder nor conductive agent stores lithium, so every extra 1% takes one percentage point off the active material share and damages energy density straight away; but one part less and the particles will not hold, the electron path breaks, internal resistance rises and cycling worsens. The electrode recipe is therefore a three-way balance: bonding, conduction and active material share. Engineering practice presses the binder down to just enough — usually a few percent of sheet mass, with SBR often under two percent in the water-based anode; CMC then adjusts slurry rheology and the conductive agent builds the path. The recipe is not a matter of less being better, but of finding the turning point between powder shedding and internal resistance.

#### Key metrics and verification
Battery-grade binder is judged on several groups of metrics: molecular weight and distribution decide bonding strength and slurry viscosity, and too wide a distribution makes grit appear in coating; solids content and viscosity decide whether the slurry coats stably; metal impurities and moisture are controlled at the ppm level, and impurities trigger self-discharge and side reactions. The user side also looks at swelling ratio, glass transition temperature and film formation — an anode binder that swells too much in electrolyte fails. Verification finally lands on the electrode sheet: peel strength, first-cycle efficiency, internal resistance and cycling; passing the metrics does not mean the sheet works, and electrode-level trials are the authority.

### 使用场景
**什么时候用**

- Water-based slurry for graphite anodes (the SBR+CMC combination)
- Oil-based slurry for ternary and lithium iron phosphate cathodes (PVDF)
- Dedicated bonding for silicon-carbon anodes (PAA and crosslinked systems)
- Coating of thick high-areal-capacity electrode sheets —— a thick electrode is more sensitive to bonding and rheology, so the binder recipe is adjusted in step
- Electrode sheets for large cylindrical cells —— winding tension is high, demanding higher peel strength and flexibility

**什么时候不用**

- As a general-purpose adhesive (battery grade is customized for electrode coating, and general bonding has its own structural adhesive and hot melt systems)
- Bonding high-temperature structural parts (the binder serves only the bond of particles and collector inside the electrode sheet)
- Joints that must conduct —— the binder itself is insulating, and conduction is delivered by the conductive agent or by soldering

### 容易混淆
- vs **li-conductive-agent**：Both live in the electrode sheet, each with its own duty —— the binder handles holding together (the mechanical skeleton), the conductive agent handles getting through (the electron path); both doses eat into the active material share, and their ratio is a core trade of electrode design.
- vs **pvdf**：PVDF resin (608) is the general category of anticorrosion fluorine material, while this card covers the battery-grade PVDF bonding system —— battery grade demands another order of magnitude on molecular weight distribution, slurry viscosity and metal impurities.
- vs **CMC**：CMC is the thickening and suspending helper in water-based slurry, and a film of it alone is brittle with weak bonding; SBR is what supplies the elastic bonding points. The two often work as partners, but CMC cannot take over the bonding role of SBR.

### 选择题
Why does the graphite anode move to water-based SBR plus CMC instead of keeping PVDF?
- A. SBR bonds more strongly than PVDF on any surface
- B. Because SBR is cheaper and easier to buy
- C. PVDF is reduced and decomposed at the anode potential and cannot be used at all
- D. Graphite has a weakly polar surface and the PVDF system relies on organic solvent; SBR and CMC can use water as the solvent, with flexible bonding and suspending/thickening cleanly divided

答案: D

解析: Graphite has a weakly polar surface, and PVDF bonds to it only through the NMP organic solvent system; SBR rubber particles provide flexible bonding, CMC provides thickening, suspending and polar adsorption, and the two complete the coating with water as solvent —— going water-based frees the anode slurry from solvent recovery and safety burdens and makes it the mainstream route.

### 接下来学什么

- [[li-conductive-agent]] —— the other supporting player in the electrode sheet —— the conductive agent
- [[pvdf]] —— the new demands silicon anodes place on the binder

### 来源
- Industry consensus (as of 2026-11)
