## 1880. MXene 2D Material

- id: `mxene`
- 主题: `t7`

### 是什么

MXene is a family of transition-metal carbide/nitride two-dimensional materials (Ti₃C₂Tₓ and others), written Mₙ₊₁XₙTₓ: M is a transition metal, X is carbon or nitrogen and T is a surface termination group. Its parent is the MAX-phase layered ceramic (such as Ti₃AlC₂); a fluorine-bearing etchant selectively strips the aluminum layer in between, and the remaining two-dimensional sheets are then intercalated and delaminated to few-layer or single-layer flakes. "A two-dimensional material that conducts better than graphene" is its label — the in-plane Ti-C-Ti metallic bonds give the sheet a metallic character of its own, with conductivity reaching the 15 000 S/cm order; the surface in turn carries -O/-OH/-F functional groups, so hydrophilicity, interlayer spacing and electrochemical activity are all tunable. The usual delivery forms are aqueous or organic dispersions, filtered films and powders; it fears oxygen and water, so it is not a material to leave lying about.

### 别名

MXene, Ti₃C₂Tx, two-dimensional carbide

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="MXene: a Ti3C2 two-dimensional carbide with metallic bonding, used for EMI shielding"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">MXene: the 2D material that outconducts graphene</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Ti₃C₂Tx carbide · metallic bonding</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Conductivity 15 000 S/cm — EMI newcomer</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">EMI shielding and supercapacitors</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Industry consensus (as of 2026-10)</text></svg>
```

### 一句话

The newcomer for electromagnetic shielding and supercapacitors.

### 演示注解

Figure note: transition-metal carbide Ti₃C₂Tx, conducting through metallic bonds.

### 正文分点

#### The Two-Dimensional Carbide with Metallic Bonding
The metallic bonds of the Ti-C-Ti layer let electrons travel in-plane almost as in a metal conductor — the conductive odd one out in the two-dimensional family. Graphene relies on sp² conjugation and molybdenum disulfide on a semiconductor band gap; MXene is the rare two-dimensional sheet that carries metallic character of its own. But the claim needs reading carefully: 15 000 S/cm is a typical high value for a film or a compact, and good conduction in a single sheet is not good conduction in a macroscopic part — contact resistance between sheets, stacking orientation and surface functional groups all pull the effective conductivity down. So in shielding or current-collector use the process must pursue tight sheet-to-sheet overlap and oriented stacking rather than comparing powder conductivity alone. The sheets stack by van der Waals force, and intercalated ions or molecules can hold the spacing open — the handle for tuning ion transport later.

#### Tuning the Surface Groups (-O/-OH/-F)
After etching and delamination the sheet surface keeps three kinds of termination — oxygen, hydroxyl and fluorine — in proportions set by the etchant and the after-treatment. That is where "chemically designable" comes from: -OH makes the sheet hydrophilic and stably dispersible in water and offers sites for intercalating ions; -O is comparatively inert and affects conductivity and catalytic activity; -F changes surface energy and wetting. The interlayer spacing can be propped open by water, ions or organic molecules, which directly decides how fast ions go in and out and how the capacitance behaves. The price is that the surface state is also where oxidation starts: titanium is oxidized from the surface into TiO₂ and conductivity and electrochemical performance fall together, so a dispersion is stored away from light, cold or under inert atmosphere and used soon after opening. On an order, state termination groups, layer count and flake size — far more useful than writing "MXene" alone.

#### The Application Edge in EMI Shielding
A film of MXene compounded with polymer only 10 μm thick can reach shielding effectiveness above 50 dB, resting on high conductivity plus multiple reflection and absorption at the many-layer interfaces; a conventional metal mesh or conductive coating usually has to be thicker and is less flexible for the same grade. What engineering really has to look at is not a single-point shielding value but thickness, flexibility, retention after folding and oxidation stability — the thinner the film the harder to make it uniform, and interface defects drop the shielding value fast. Another popular use is the supercapacitor electrode: the sheets have a large theoretical specific surface and good conduction, but restacking blocks the ion channels, so intercalation, pore-making or compounding with carbon materials is needed to hold the structure open. Antennas, sensors and seawater-desalination membranes are also being researched, most of them still between laboratory and pilot.

#### The Preparation Route and Cost
The mainstream preparation runs the fluorine-bearing etch route: Ti₃AlC₂ powder is soaked in hydrofluoric acid, or lithium fluoride and hydrochloric acid generate hydrofluoric acid in situ (gentler, with larger flakes); there are also molten-salt and electrochemical fluorine-free routes, still at the scale-up stage. The flow is roughly etch, wash to neutral, intercalate, delaminate by ultrasound or shear, classify by centrifuge, and finally make a dispersion or a filtered film. The difficulty concentrates in three places: hydrofluoric acid is dangerous and waste liquor treatment is expensive; flake size and layer-count distribution are hard to control; and the yield is low. That is its present state — easy in the laboratory, hard at ton scale. When buying, look at layer count, flake size, solids content, termination groups and storage conditions before talking price; staring at conductivity alone easily buys a lot with fine-looking data that sheds powder in use.

### 使用场景

**什么时候用**

- Electromagnetic interference (EMI) shielding film
- Supercapacitor electrodes
- Antennas and sensors
- Flexible EMI shielding and wearable devices — the sheet network changes resistance under compression and stretch, so it can also serve as a strain sensor
- Ion sieving and seawater desalination membranes — intercalation tunes the spacing to ion scale for selective transport

**什么时候不用**

- Oxidizes easily (surface turns to TiO₂) — inert-atmosphere storage needed
- Small output at high cost — the gap from laboratory to factory
- Devices exposed to water and oxygen long term — performance decays after oxidation, so encapsulation or inert packaging is a must
- Commodity conduction and shielding where cost is extremely sensitive — metal foil, carbon black and conductive cloth are better value

### 容易混淆

- vs **Graphene**：graphene is "a single carbon layer (sp²)", MXene "three atomic layers (M-X-M) plus surface groups" — both two-dimensional, chemically wholly different.
- vs **CNT**：carbon nanotubes are "one-dimensional tubes", MXene "two-dimensional sheets" — dimension and conduction mechanism differ.
- vs **MAX phase**：the MAX phase is MXene's parent — a three-dimensional layered ceramic (Ti₃AlC₂ and so on); only after the A-layer element is etched away does the two-dimensional MXene appear — one is a bulk precursor and the other a delaminated sheet, and ordering and use differ.

### 选择题

Why is MXene "more conductive than graphene"?
- A. It has more layers, so stacked conduction is faster
- B. The metal-carbide layer conducts through metallic bonds — measured film conductivity is often above that of defect-laden graphene film
- C. The surface termination groups are superconductors
- D. It is thinner, so the electron path is shorter

答案: B

解析: MXene's metal-carbide layer (Ti-C-Ti) "conducts through metallic bonds" — conductivity can reach 15 000 S/cm (graphene is about 10⁴–10⁵ but real films are lower for defects); measured MXene film conductivity is often above that of graphene film.

### 接下来学什么

- [[graphene]] —— graphene comparison
- [[cnt]] —— the carbon tube extended

### 来源

- Industry consensus (as of 2026-10)
